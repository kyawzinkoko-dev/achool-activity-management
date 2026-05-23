<?php
// app/Http/Controllers/AdminTeacherController.php
namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Major;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class AdminTeacherController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Teachers/Index', [
            // Include major relationship for the table
            'teachers' => User::where('role', 'teacher')->with('major')->latest()->get(),
            'majors'   => Major::all() // To populate the dropdown
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|min:8',
            'major_id' => 'required|exists:majors,id', 
        ]);
       // dd($validated);

        User::create([
            'name'     => $validated['name'],
            'email'    => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role'     => 'teacher',
            'major_id' => $validated['major_id'],
        ]);

        return redirect()->route('admin.teachers.index')
            ->with('success', 'Teacher enrolled successfully.');
    }

    public function destroy($id)
    {
        $teacher = User::findOrFail($id);
        $teacher->delete();
        return back()->with('success', 'Teacher removed.');
    }
}