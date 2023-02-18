<?php

namespace App\Models;

use Grimzy\LaravelMysqlSpatial\Eloquent\SpatialTrait;
use Grimzy\LaravelMysqlSpatial\Types\LineString;
use Grimzy\LaravelMysqlSpatial\Types\Point;
use Illuminate\Database\Eloquent\BroadcastsEvents;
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

  protected function route(): Attribute
  {
    return Attribute::make(
      get: fn ($value) => array_map(
        fn ($point) => (['lat' => $point[1], 'lng' => $point[0]]),
        $value->jsonSerialize()->getCoordinates()
      ),
      set: fn ($value) => new LineString(array_map(
        fn ($p) => new Point($p['lat'], $p['lng']),
        $value
      ))
    );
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
