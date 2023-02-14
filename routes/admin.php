<?php

use App\Http\Controllers\ZoneController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
  return Inertia::render('Admin/Dashboard');
})->name('admin.dashboard');

Route::resource('zones', ZoneController::class)->names('admin.zones');
