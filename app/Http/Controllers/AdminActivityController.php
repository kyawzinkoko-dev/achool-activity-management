<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\Category;
use App\Models\Major;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AdminActivityController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'activities' => Activity::with(['category'])
                // Crucial: This counts ONLY approved students for the progress bars
                ->withCount(['users as approved_participants_count' => function ($query) {
                    $query->where('activity_users.status', 'approved');
                }])
                ->latest()
                ->get(),
            'stats' => [
                'total_events' => Activity::count(),
                'total_registrations' => DB::table('activity_users')->where('status', 'approved')->count(),
                'global_pending_count' => DB::table('activity_users')->where('status', 'pending')->count(),
            ]
        ]);
    }

    public function show(Activity $activity)
    {
        $activity->load(['category', 'major']);

        // 1. Get only APPROVED participants for the roster
        $participants = $activity->users()
            ->wherePivot('status', 'approved')
            ->select('users.id', 'users.name', 'users.email', 'users.roll_no', 'users.year')
            ->get();

        // 2. Get only PENDING requests for the approval tab
        $pendingRequests = DB::table('activity_users')
            ->join('users', 'activity_users.user_id', '=', 'users.id')
    
            ->leftJoin('majors', 'users.major_id', '=', 'majors.id')
            ->where('activity_users.activity_id', $activity->id)
            ->where('activity_users.status', 'pending')
            ->select(
                'activity_users.id',
                'users.name as student_name',
                'users.email as student_email',
                'users.roll_no',
                'users.year as student_year',
                'majors.name as student_major' // Get the major name
            )
            ->get();

        return Inertia::render('Admin/Activities/Show', [
            'activity' => $activity,
            'participants' => $participants,
            'pendingRequests' => $pendingRequests,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Activities/Create', [
            'categories' => Category::all(),
            'majors' => Major::all(),
        ]);
    }
    public function destroy(Activity $activity)
    {
        // Optional: Manually detach users if you didn't use cascade on the migration
        // $activity->users()->detach();

        $activity->delete();

        return redirect()->route('admin.dashboard')
            ->with('success', 'Activity and all associated records deleted successfully.');
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'category_id' => 'required|exists:categories,id',
            'location' => 'nullable|string',
            'start_time' => 'nullable|date',
            'end_time' => 'nullable|date|after_or_equal:start_time',
            'max_participants'=>'nullable|numeric',
            'requires_approval' => 'boolean',
            'major_id' => 'nullable|exists:majors,id',
            'target_year' => 'nullable|integer|between:1,4',
        ]);
       // dd($validated);

        Activity::create($validated);

        return redirect()->route('admin.dashboard')->with('success', 'Activity created successfully.');
    }
    // AdminActivityController.php

    public function registrations()
    {
       

        return Inertia::render('Admin/Registrations', [
'registrations' => DB::table('activity_users')
    ->join('users', 'activity_users.user_id', '=', 'users.id')
    ->join('activities', 'activity_users.activity_id', '=', 'activities.id')
    ->select(
        'activity_users.id', 
        'activity_users.activity_id', // Added this
        'users.name as student_name', 
        'users.email as student_email', 
        'activities.title as activity_title'
    )
    ->where('activity_users.status', 'pending')
    ->get()
        ]);
    }

    public function updateRegistrationStatus(Request $request, $id)
    {
        //dd('here');
        $request->validate([
            'status' => 'required|in:approved,rejected'
        ]);

        DB::table('activity_users')
            ->where('id', $id)
            ->update(['status' => $request->status]);

        return back()->with('success', 'Student status updated.');
    }
}
