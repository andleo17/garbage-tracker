<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreZoneRequest;
use App\Http\Requests\UpdateZoneRequest;
use App\Models\Zone;
use Inertia\Inertia;

class ZoneController extends Controller
{
  /**
   * Display a listing of the resource.
   *
   * @return \Illuminate\Http\Response
   */
  public function index()
  {
    return Inertia::render('Admin/Zones/Index', ['zones' => Zone::all()]);
  }

  /**
   * Show the form for creating a new resource.
   *
   * @return \Illuminate\Http\Response
   */
  public function create()
  {
    //
  }

  /**
   * Store a newly created resource in storage.
   *
   * @param  \App\Http\Requests\StoreZoneRequest  $request
   * @return \Illuminate\Http\Response
   */
  public function store(StoreZoneRequest $request)
  {
    //
  }

  /**
   * Display the specified resource.
   *
   * @param  \App\Models\Zone  $zone
   * @return \Illuminate\Http\Response
   */
  public function show(Zone $zone)
  {
    //
  }

  /**
   * Show the form for editing the specified resource.
   *
   * @param  \App\Models\Zone  $zone
   * @return \Illuminate\Http\Response
   */
  public function edit(Zone $zone)
  {
    return Inertia::render('Admin/Zones/Edit', ['zone' => $zone]);
  }

  /**
   * Update the specified resource in storage.
   *
   * @param  \App\Http\Requests\UpdateZoneRequest  $request
   * @param  \App\Models\Zone  $zone
   * @return \Illuminate\Http\Response
   */
  public function update(UpdateZoneRequest $request, Zone $zone)
  {
    //
  }

  /**
   * Remove the specified resource from storage.
   *
   * @param  \App\Models\Zone  $zone
   * @return \Illuminate\Http\Response
   */
  public function destroy(Zone $zone)
  {
    //
  }
}
