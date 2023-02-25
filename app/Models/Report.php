<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use MatanYadaev\EloquentSpatial\Traits\HasSpatial;
use MatanYadaev\EloquentSpatial\Objects\Point;
use Illuminate\Database\Eloquent\Concerns\HasTimestamps;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
  use HasFactory;
  use HasSpatial;

  protected $fillable = ['location', 'description', 'image_paths'];

  protected $casts = [
    'is_important' => 'boolean',
    'created_at' => 'datetime',
    'image_paths' => 'array',
    'location' => Point::class,
  ];

  public function user()
  {
    return $this->belongsTo(User::class);
  }
}
