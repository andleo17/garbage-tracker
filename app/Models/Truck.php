<?php

namespace App\Models;

use Grimzy\LaravelMysqlSpatial\Eloquent\SpatialTrait;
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

  public function getLocationAttribute($value)
  {
    if ($value === null) return null;
    $point = $value->jsonSerialize()->getCoordinate();

    return ['lat' => $point[1], 'lng' => $point[0]];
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
