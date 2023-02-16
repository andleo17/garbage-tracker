<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreReportRequest;
use App\Http\Requests\UpdateReportRequest;
use App\Models\Report;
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
    return Inertia::render('Admin/Reports/Index', ['reports' => Report::all()]);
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
    print($request->all());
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
    return Inertia::render('Admin/Reports/Edit', ['report' => $report]);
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
