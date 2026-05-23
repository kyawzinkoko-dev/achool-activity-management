<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentController extends Controller
{
    /**
     * Display the Student's Personal Hub
     */
    public function dashboard()
    {
        $user = auth()->user();

        return Inertia::render('Student/Dashboard', [
            // Available: In future, has space, and user hasn't touched it yet
            'availableActivities' => Activity::with('category')
                ->whereDoesntHave('users', function ($query) use ($user) {
                    $query->where('user_id', $user->id);
                })
                ->where(function ($query) {
                    $query->whereNull('start_time')
                        ->orWhere('start_time', '>', now());
                })
                ->latest()
                ->get()
                ->filter(function ($activity) {
                    if (!$activity->max_participants) return true;
                    return $activity->approved_participants_count < $activity->max_participants;
                })->values(),

            'joinedActivities' => $user->activities()->wherePivot('status', 'approved')->with('category')->get(),
            'pendingRequests'  => $user->activities()->wherePivot('status', 'pending')->with('category')->get(),
            'rejectedRequests' => $user->activities()->wherePivot('status', 'rejected')->with('category')->get(),
        ]);
    }

    /**
     * Handle the registration request
     */
    public function join(Activity $activity)
    {
        $user = auth()->user();

        // 1. Basic Guards
        if (!$user || $user->role !== 'student') {
            return back()->with('error', 'Only students can register for activities.');
        }

        // 2. Check if already registered
        if ($user->activities()->where('activity_id', $activity->id)->exists()) {
            return back()->with('error', 'You have already submitted a request for this event.');
        }

        // 3. Strict Capacity Check
        // We only count approved members against the limit
        $currentCount = $activity->users()->wherePivot('status', 'approved')->count();

        if ($activity->max_participants && $currentCount >= $activity->max_participants) {
            return back()->with('error', 'Registration Failed: This activity is currently full.');
        }

        // 4. Logic: Status assignment
        $status = $activity->requires_approval ? 'pending' : 'approved';

        $user->activities()->attach($activity->id, [
            'status' => $status,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return back()->with('success', $status === 'pending'
            ? 'Request submitted! Please wait for teacher approval.'
            : 'Success! You are now enrolled.');
    }
}
