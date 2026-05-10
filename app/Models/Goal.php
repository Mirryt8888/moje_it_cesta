<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Goal extends Model
{
   protected $fillable = ['nazev', 'is_completed', 'user_id'];

    protected function serializeDate($date)
    {
        return $date->format('d.m.Y');
    }
}
