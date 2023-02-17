<?php

namespace App\Enums;

enum ReportState: string
{
  case Pending = 'Pending';
  case Accepted = 'Accepted';
  case Rejected = 'Rejected';
}
