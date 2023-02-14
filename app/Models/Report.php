<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
  use HasFactory;

  protected $fillable = ['location', 'description', 'image_paths'];

  protected $cast = ['image_paths' => 'array', 'location' => 'json'];
}
