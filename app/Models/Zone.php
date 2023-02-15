<?php

namespace App\Models;

use Grimzy\LaravelMysqlSpatial\Eloquent\SpatialTrait;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Zone extends Model
{
  use HasFactory;
  use SoftDeletes;
  use SpatialTrait;

  protected $fillable = ['name', 'area', 'state'];

  protected $spatialFields = [
    'area'
  ];

  public function getAreaAttribute($value)
  {
    $coordinates = [];
    $pointCoordinates = $value->jsonSerialize()->getCoordinates()[0];

    foreach ($pointCoordinates as $point) {
      array_push($coordinates, ['lat' => $point[1], 'lng' => $point[0]]);
    }

    return $coordinates;
  }
}
