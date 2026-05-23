<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Major;
use App\Models\Category;
use App\Models\Activity;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create Majors (Fixed variable assignments)
        $cs = Major::create(['name' => 'Computer Science']);
        $law = Major::create(['name' => 'Law']);
        $bio = Major::create(['name' => 'Bio Chemistry']);
        $astro = Major::create(['name' => 'Astrology']);
        $arch = Major::create(['name' => 'Archeology']);
        $mm = Major::create(['name' => 'Myanmar']);
        $hist = Major::create(['name' => 'History']);
        $eng = Major::create(['name' => 'English']);
        $intLaw = Major::create(['name' => 'International Law']);

        // 2. Create Categories
        $workshop = Category::create(['name' => 'Workshop', 'slug' => 'workshop']);
        $sports = Category::create(['name' => 'Sports', 'slug' => 'sports']);
        $seminar = Category::create(['name' => 'Seminar', 'slug' => 'seminar']);

        // 3. Create Admin
        User::create([
            'name' => 'System Admin',
            'email' => 'admin@uni.edu',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // 4. Create Teacher (Linked to CS)
        User::create([
            'name' => 'Dr. Smith',
            'email' => 'smith@uni.edu',
            'password' => Hash::make('password'),
            'role' => 'teacher',
            'major_id' => $cs->id,
        ]);

        // 5. Create Sample Students (Using String Years to match your React Select)
        $student1 = User::create([
            'name' => 'John Doe',
            'email' => 'student@uni.edu',
            'password' => Hash::make('password'),
            'role' => 'student',
            'major_id' => $cs->id,
            'year' => 'Second Year', // Matches your React option
            'roll_no' => 'CS-001',
        ]);

        $student2 = User::create([
            'name' => 'Jane Smith',
            'email' => 'jane@uni.edu',
            'password' => Hash::make('password'),
            'role' => 'student',
            'major_id' => $cs->id,
            'year' => 'Honours', // New Option
            'roll_no' => 'CS-002',
        ]);

        // 6. Create Sample Activities

        // Activity 1: Requires Approval
        $hackathon = Activity::create([
            'title' => 'AI Hackathon 2026',
            'description' => 'A 24-hour coding challenge focused on RAG patterns.',
            'category_id' => $workshop->id,
            'requires_approval' => true,
            'max_participants' => 20,
            'major_id' => $cs->id,
            'start_time' => now()->addDays(10)->setTime(9, 0),
            'location' => 'Tech Lab 1',
        ]);

        // Activity 2: Auto-Join
        Activity::create([
            'title' => 'University Fun Run',
            'description' => 'Annual marathon open to all students!',
            'category_id' => $sports->id,
            'requires_approval' => false,
            'max_participants' => 200,
            'start_time' => now()->addDays(5)->setTime(7, 30),
            'location' => 'Main Campus Gate',
        ]);

        // 7. Seed some initial registrations for Testing your Manage Roster page

        // Let's put John Doe as "Pending" for the Hackathon
        DB::table('activity_users')->insert([
            'activity_id' => $hackathon->id,
            'user_id' => $student1->id,
            'status' => 'pending',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // Let's put Jane Smith as "Approved" for the Hackathon
        DB::table('activity_users')->insert([
            'activity_id' => $hackathon->id,
            'user_id' => $student2->id,
            'status' => 'approved',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}
