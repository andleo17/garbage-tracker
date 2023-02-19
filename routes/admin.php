<?php

use App\Http\Controllers\ReportController;
use App\Http\Controllers\TruckController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ZoneController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
  return Inertia::render('Admin/Dashboard');
})->name('admin.dashboard');

Route::resource('zones', ZoneController::class)->names('admin.zones');
Route::resource('trucks', TruckController::class)->names('admin.trucks');
Route::resource('reports', ReportController::class)->except('store')->names('admin.reports');
Route::resource('users', UserController::class)->names('admin.users');
