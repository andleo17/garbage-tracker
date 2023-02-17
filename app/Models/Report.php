<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Grimzy\LaravelMysqlSpatial\Eloquent\SpatialTrait;
use Grimzy\LaravelMysqlSpatial\Types\Point;
use Illuminate\Database\Eloquent\Concerns\HasTimestamps;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
  use HasFactory;
  use SpatialTrait;

  protected $fillable = ['location', 'description', 'image_paths'];

  protected $casts = ['is_important' => 'boolean', 'created_at' => 'datetime'];

  protected $spatialFields = ['location'];

  protected function imagePaths(): Attribute
  {
    return Attribute::make(
      get: fn ($value) => json_decode($value),
      set: fn ($value) => json_encode($value)
    );
  }

  protected function location(): Attribute
  {
    return Attribute::make(
      get: function ($value) {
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
}
