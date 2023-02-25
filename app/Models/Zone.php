<?php

namespace App\Models;

use MatanYadaev\EloquentSpatial\Traits\HasSpatial;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use MatanYadaev\EloquentSpatial\Objects\LineString;
use MatanYadaev\EloquentSpatial\Objects\Point;
use MatanYadaev\EloquentSpatial\Objects\Polygon;

class Zone extends Model
{
  use HasFactory;
  use SoftDeletes;
  use HasSpatial;

  protected $fillable = ['name', 'area', 'state'];

  protected $casts = [
    'area' => Polygon::class,
  ];

  public function trucks()
  {
    return $this->hasMany(Truck::class);
  }
}
