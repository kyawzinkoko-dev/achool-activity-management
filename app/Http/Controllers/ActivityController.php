<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityController extends Controller
{
    public function index(Request $request)
    {
        $activities = Activity::with(['category', 'major'])
            // 1. Filter only by Category slug (Removed Major/Year restrictions)
            ->when($request->category, function ($query, $slug) {
                $query->whereHas('category', fn($q) => $q->where('slug', $slug));
            })
            // 2. Sorting Logic: Show upcoming events first
            ->orderByRaw('start_time IS NULL ASC')
            ->orderBy('start_time', 'asc')
            ->get();

        return Inertia::render('Welcome', [
            'activities' => $activities,
            'categories' => Category::all(),
            'filters' => $request->only(['category']),
        ]);
    }

    public function show(Activity $activity)
    {
        // Load relationships and specifically count only 'approved' participants
        $activity->load(['category', 'major'])
            ->loadCount(['users as approved_participants_count' => function ($query) {
                $query->where('status', 'approved');
            }]);

        $user = auth()->user();

        // Check if student has an existing registration record
        $registration = $user
            ? $user->activities()->where('activity_id', $activity->id)->first()
            : null;

        return Inertia::render('Activities/Show', [
            'activity' => $activity,
            // !! converts the object/null to a boolean
            'isJoined' => !!$registration,
            // Accessing pivot data correctly
            'registrationStatus' => $registration ? $registration->pivot->status : null,
        ]);
    }
}