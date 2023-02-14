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

  protected $fillable = ['name', 'area'];

  protected $spatialFields = [
    'area'
  ];
}
