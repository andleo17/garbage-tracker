<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTruckRequest;
use App\Http\Requests\UpdateTruckRequest;
use App\Models\Truck;
use App\Models\User;
use App\Models\Zone;
use Grimzy\LaravelMysqlSpatial\Types\LineString;
use Grimzy\LaravelMysqlSpatial\Types\Point;
use Inertia\Inertia;

class TruckController extends Controller
{
  /**
   * Display a listing of the resource.
   *
   * @return \Illuminate\Http\Response
   */
  public function index()
  {
    return Inertia::render('Admin/Trucks/Index', ['trucks' => Truck::with('user', 'zone')->get()]);
  }

  /**
   * Show the form for creating a new resource.
   *
   * @return \Illuminate\Http\Response
   */
  public function create()
  {
    return Inertia::render('Admin/Trucks/Create', ['zones' => Zone::all(), 'drivers' => User::whereIn('role', ['Driver', 'Admin'])->get()]);
  }

  /**
   * Store a newly created resource in storage.
   *
   * @param  \App\Http\Requests\StoreTruckRequest  $request
   * @return \Illuminate\Http\Response
   */
  public function store(StoreTruckRequest $request)
  {
    $truck = new Truck();

    $truck->licensePlate = $request->licensePlate;
    $truck->state = $request->state;
    $truck->route = $request->route;

    if ($request->user_id) $truck->user_id = $request->user_id;
    if ($request->zone_id) $truck->zone_id = $request->zone_id;

    $truck->save();

    return redirect()->route('admin.trucks.index');
  }

  /**
   * Display the specified resource.
   *
   * @param  \App\Models\Truck  $truck
   * @return \Illuminate\Http\Response
   */
  public function show(Truck $truck)
  {
    //
  }

  /**
   * Show the form for editing the specified resource.
   *
   * @param  \App\Models\Truck  $truck
   * @return \Illuminate\Http\Response
   */
  public function edit(Truck $truck)
  {
    return Inertia::render('Admin/Trucks/Edit', ['truck' => $truck, 'zones' => Zone::all(), 'drivers' => User::all()]);
  }

  /**
   * Update the specified resource in storage.
   *
   * @param  \App\Http\Requests\UpdateTruckRequest  $request
   * @param  \App\Models\Truck  $truck
   * @return \Illuminate\Http\Response
   */
  public function update(UpdateTruckRequest $request, Truck $truck)
  {
    $truck->licensePlate = $request->licensePlate;
    $truck->state = $request->state;
    $truck->route = $request->route;

    if ($request->user_id) $truck->user_id = $request->user_id;
    if ($request->zone_id) $truck->zone_id = $request->zone_id;

    $truck->save();

    return redirect()->route('admin.trucks.index');
  }

  /**
   * Remove the specified resource from storage.
   *
   * @param  \App\Models\Truck  $truck
   * @return \Illuminate\Http\Response
   */
  public function destroy(Truck $truck)
  {
    $truck->delete();
    return redirect()->route('admin.trucks.index');
  }
}
