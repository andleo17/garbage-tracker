<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreReportRequest;
use App\Http\Requests\UpdateReportRequest;
use App\Models\Report;
use Grimzy\LaravelMysqlSpatial\Types\Point;
use Inertia\Inertia;

class ReportController extends Controller
{
  /**
   * Display a listing of the resource.
   *
   * @return \Illuminate\Http\Response
   */
  public function index()
  {
    return Inertia::render('Admin/Reports/Index', ['reports' => Report::with('user')->get()]);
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
   * @param  \App\Http\Requests\StoreReportRequest  $request
   * @return \Illuminate\Http\Response
   */
  public function store(StoreReportRequest $request)
  {
    $report = new Report();

    $location = json_decode($request->location);

    $report->location = new Point($location->lat, $location->lng);
    $report->description = $request->description;
    $report->is_important = $request->isImportant;
    $report->user_id = $request->user()->id;

    if ($request->hasFile('photos')) {
      $photos_paths = [];
      foreach ($request->file('photos') as $photo) {
        $path = $photo->store('images/reports');
        array_push($photos_paths, $path);
      }
      $report->image_paths = json_encode($photos_paths);
    }

    $report->save();

    return;
  }

  /**
   * Display the specified resource.
   *
   * @param  \App\Models\Report  $report
   * @return \Illuminate\Http\Response
   */
  public function show(Report $report)
  {
    return Inertia::render('Admin/Reports/Show', ['report' => $report]);
  }

  /**
   * Show the form for editing the specified resource.
   *
   * @param  \App\Models\Report  $report
   * @return \Illuminate\Http\Response
   */
  public function edit(Report $report)
  {
    return Inertia::render('Admin/Reports/Edit', ['report' => $report->load('user')]);
  }

  /**
   * Update the specified resource in storage.
   *
   * @param  \App\Http\Requests\UpdateReportRequest  $request
   * @param  \App\Models\Report  $report
   * @return \Illuminate\Http\Response
   */
  public function update(UpdateReportRequest $request, Report $report)
  {
    //
  }

  /**
   * Remove the specified resource from storage.
   *
   * @param  \App\Models\Report  $report
   * @return \Illuminate\Http\Response
   */
  public function destroy(Report $report)
  {
    //
  }
}
