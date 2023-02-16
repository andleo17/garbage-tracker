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

  public function user()
  {
    return $this->belongsTo(User::class);
  }

  public function zone()
  {
    return $this->belongsTo(Zone::class);
  }
}
