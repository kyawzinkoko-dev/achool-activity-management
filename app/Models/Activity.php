<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Activity extends Model
{
    protected $guarded = ['id'];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function major()
    {
        return $this->belongsTo(Major::class);
    }

    public function users(){
        return $this->belongsToMany(User::class,'activity_users')->withPivot("status")->withTimestamps();
    }
}
