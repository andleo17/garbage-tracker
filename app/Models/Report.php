<?php

namespace App\Models;

use Grimzy\LaravelMysqlSpatial\Eloquent\SpatialTrait;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
  use HasFactory;
  use SpatialTrait;

  protected $fillable = ['location', 'description', 'image_paths'];

  protected $spatialFields = [
    'location',
  ];

  public function getImagePathsAttribute($value)
  {
    return json_decode($value);
  }

  public function getLocationAttribute($value)
  {
    $point = $value->jsonSerialize()->getCoordinates();

    return ['lat' => $point[1], 'lng' => $point[0]];
  }

  public function user()
  {
    return $this->belongsTo(User::class);
  }
}
