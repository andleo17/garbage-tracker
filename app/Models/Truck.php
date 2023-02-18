<?php

namespace App\Models;

use Grimzy\LaravelMysqlSpatial\Eloquent\SpatialTrait;
use Grimzy\LaravelMysqlSpatial\Types\Point;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Truck extends Model
{
  use HasFactory;
  use SpatialTrait;

  protected $fillable = ['licensePlate', 'route', 'state'];

  protected $spatialFields = [
    'location',
    'route'
  ];

  public function getRouteAttribute($value)
  {
    $coordinates = [];
    $pointCoordinates = $value->jsonSerialize()->getCoordinates();

    foreach ($pointCoordinates as $point) {
      array_push($coordinates, ['lat' => $point[1], 'lng' => $point[0]]);
    }

    return $coordinates;
  }

  protected function location(): Attribute
  {
    return Attribute::make(
      get: function ($value) {
        if (!$value) return null;
        $point = $value->jsonSerialize()->getCoordinates();
        return ['lat' => $point[1], 'lng' => $point[0]];
      },
      set: function ($value) {
        $decoded = json_decode($value);
        return new Point($decoded->lat, $decoded->lng);
      }
    );
  }

  public function user()
  {
    return $this->belongsTo(User::class);
  }

  public function zone()
  {
    return $this->belongsTo(Zone::class);
  }
}
