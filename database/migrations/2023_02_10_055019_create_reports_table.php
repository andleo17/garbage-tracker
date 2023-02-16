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
    Schema::create('reports', function (Blueprint $table) {
      $table->id();
      $table->point('location');
      $table->text('description');
      $table->json('image_paths')->nullable();
      $table->boolean('is_important')->default(false);
      $table->enum('state', ['Pending', 'Accepted', 'Rejected'])->default('Pending');
      $table->timestamps();
      $table->softDeletes();
      $table->foreignId('user_id')->constrained();
    });
  }

  /**
   * Reverse the migrations.
   *
   * @return void
   */
  public function down()
  {
    Schema::dropIfExists('reports');
  }
};
