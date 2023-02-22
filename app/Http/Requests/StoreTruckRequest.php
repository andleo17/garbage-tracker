<?php

namespace App\Http\Requests;

use App\Models\Truck;
use Illuminate\Foundation\Http\FormRequest;

class StoreTruckRequest extends FormRequest
{
  /**
   * Determine if the user is authorized to make this request.
   *
   * @return bool
   */
  public function authorize()
  {
    return true;
  }

  /**
   * Get the validation rules that apply to the request.
   *
   * @return array<string, mixed>
   */
  public function rules()
  {
    return [
      'licensePlate' => 'string|required|unique:' . Truck::class,
      'route' => 'array|required',
      'state' => 'boolean|required',
      'zone_id' => 'nullable|numeric',
      'user_id' => 'nullable|numeric|unique:trucks,user_id'
    ];
  }
}
