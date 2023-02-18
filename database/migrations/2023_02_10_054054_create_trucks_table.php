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
    Schema::create('trucks', function (Blueprint $table) {
      $table->id();
      $table->string('licensePlate')->unique();
      $table->point('location')->nullable();
      $table->lineString('route');
      $table->boolean('state')->default(true);
      $table->timestamps();
      $table->foreignId('zone_id')->nullable()->constrained();
      $table->foreignId('user_id')->nullable()->unique()->constrained();
    });
  }

  /**
   * Reverse the migrations.
   *
   * @return void
   */
  public function down()
  {
    Schema::dropIfExists('trucks');
  }
};
