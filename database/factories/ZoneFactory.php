<?php

namespace Database\Factories;

use Grimzy\LaravelMysqlSpatial\Types\LineString;
use Grimzy\LaravelMysqlSpatial\Types\Point;
use Grimzy\LaravelMysqlSpatial\Types\Polygon;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\DB;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Zone>
 */
class ZoneFactory extends Factory
{
  /**
   * Define the model's default state.
   *
   * @return array<string, mixed>
   */
  public function definition()
  {
    $lat = $this->faker->randomFloat(14, -6.77, -6.73);
    $lng = $this->faker->randomFloat(14, -79.86, -79.81);

    return [
      'name' => $this->faker->city(),
      'area' => new Polygon([new LineString([
        new Point($lat, $lng),
        new Point($lat + 0.0004, $lng),
        new Point($lat + 0.0004, $lng + 0.0004),
        new Point($lat, $lng + 0.004),
        new Point($lat, $lng),
      ])]),
      'state' => $this->faker->boolean(90)
    ];
  }
}
