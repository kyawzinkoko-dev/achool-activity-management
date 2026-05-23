<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;

class TeacherController extends Controller
{
    /**
     * Show all activities and high-level participation stats.
     */
    public function index()
    {
        return Inertia::render('Teacher/Dashboard', [
            'activities' => Activity::with('category')
                ->withCount(['users as approved_count' => function ($q) {
                    $q->where('status', 'approved');
                }])
                ->latest()
                ->get(),
            'stats' => [
                'total_students' => User::where('role', 'student')->count(),
                'active_activities' => Activity::count(),
            ]
        ]);
    }

    /**
     * Show specific activity with a filterable participant list.
     */
    public function show(Activity $activity, Request $request)
    {
        $activity->load(['category', 'major']);

        $participants = $activity->users()
            ->with('major')
            ->when($request->major_id, function ($q, $major_id) {
                $q->where('major_id', $major_id);
            })
            ->when($request->year, function ($q, $year) {
                $q->where('target_year', $year);
            })
            ->get();

        return Inertia::render('Teacher/ActivityView', [
            'activity' => $activity,
            'participants' => $participants,
            'majors' => \App\Models\Major::all(), // Add this to populate the filter
            'filters' => $request->only(['major_id', 'year'])
        ]);
    }
}
