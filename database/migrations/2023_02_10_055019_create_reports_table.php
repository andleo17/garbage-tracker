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
      $table->text('description');
      $table->point('location');
      $table->json('images')->nullable();
      $table->boolean('emergency')->default(false);
      $table->enum('state', ['Pending', 'Accepted', 'Rejected'])->default('Pending');
      $table->timestamps();
      $table->foreignId('user_id')->constrained();
      $table->foreignId('report_category_id')->nullable()->constrained();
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
