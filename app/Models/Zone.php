<?php

namespace App\Models;

use Grimzy\LaravelMysqlSpatial\Eloquent\SpatialTrait;
use Grimzy\LaravelMysqlSpatial\Types\LineString;
use Grimzy\LaravelMysqlSpatial\Types\Point;
use Grimzy\LaravelMysqlSpatial\Types\Polygon;
use Illuminate\Database\Eloquent\Casts\Attribute;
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

  protected function area(): Attribute
  {
    return Attribute::make(
      get: function ($value) {
        $coordinates = [];
        $pointCoordinates = $value->jsonSerialize()->getCoordinates()[0];

        foreach ($pointCoordinates as $point) {
          array_push($coordinates, ['lat' => $point[1], 'lng' => $point[0]]);
        }

        return $coordinates;
      },
      set: fn ($value) => new Polygon([
        new LineString(
          array_map(
            fn ($p) =>  new Point($p['lat'], $p['lng']),
            $value
          )
        )
      ])
    );
  }

  public function trucks()
  {
    return $this->hasMany(Truck::class);
  }
}
