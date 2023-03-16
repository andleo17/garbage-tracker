<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
  /**
   * Run the migrations.
   *
   * @return void
   */
  public function up()
  {
    Schema::create('days', function (Blueprint $table) {
      $table->id();
      $table->integer('rounds')->default(0);
      $table->float('distance')->default(0);
      $table->timestamp('start_at');
      $table->timestamp('finish_at');
      $table->lineString('route_path')->nullable();
      $table->point('location')->nullable();
      $table->timestamp('started_at')->nullable();
      $table->timestamp('finished_at')->nullable();
      $table->foreignId('user_id')->constrained();
      $table->foreignId('truck_id')->constrained();
      $table->foreignId('zone_id')->constrained();
      $table->timestamps();
    });
  }

  /**
   * Reverse the migrations.
   *
   * @return void
   */
  public function down()
  {
    Schema::dropIfExists('days');
  }
};
