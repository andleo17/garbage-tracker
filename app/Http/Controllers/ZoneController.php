<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreZoneRequest;
use App\Http\Requests\UpdateZoneRequest;
use App\Models\Zone;
use Grimzy\LaravelMysqlSpatial\Types\LineString;
use Grimzy\LaravelMysqlSpatial\Types\Point;
use Grimzy\LaravelMysqlSpatial\Types\Polygon;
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
    return Inertia::render('Admin/Zones/Create');
  }

  /**
   * Store a newly created resource in storage.
   *
   * @param  \App\Http\Requests\StoreZoneRequest  $request
   * @return \Illuminate\Http\Response
   */
  public function store(StoreZoneRequest $request)
  {
    $zone = new Zone();

    $zone->name = $request->name;
    $zone->state = $request->state;
    $zone->area = new Polygon([new LineString(array_map(function ($p) {
      return new Point($p['lat'], $p['lng']);
    }, $request->area))]);

    $zone->save();

    return redirect()->route('admin.zones.index');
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
    $zone->name = $request->name;
    $zone->state = $request->state;
    $zone->area = new Polygon([new LineString(array_map(function ($p) {
      return new Point($p['lat'], $p['lng']);
    }, $request->area))]);

    $zone->save();

    return redirect()->route('admin.zones.index');
  }

  /**
   * Remove the specified resource from storage.
   *
   * @param  \App\Models\Zone  $zone
   * @return \Illuminate\Http\Response
   */
  public function destroy(Zone $zone)
  {
    $zone->delete();
    return redirect()->route('admin.zones.index');
  }
}
