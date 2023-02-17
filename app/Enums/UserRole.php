<?php

namespace App\Enums;

enum UserRole: string
{
  case Citizen = 'Citizen';
  case Driver = 'Driver';
  case Admin = 'Admin';
}
