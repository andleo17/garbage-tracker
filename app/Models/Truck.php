<?php

namespace App\Models;

use MatanYadaev\EloquentSpatial\Traits\HasSpatial;
use MatanYadaev\EloquentSpatial\Objects\LineString;
use MatanYadaev\EloquentSpatial\Objects\Point;
use Illuminate\Database\Eloquent\BroadcastsEvents;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Truck extends Model
{
  use HasFactory;
  use HasSpatial;

  protected $fillable = ['licensePlate', 'route', 'state'];

  protected $casts = [
    'route' => LineString::class,
    'location' => Point::class,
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
