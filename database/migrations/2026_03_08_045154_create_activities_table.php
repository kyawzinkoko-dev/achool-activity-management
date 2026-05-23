<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('activities', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('location')->nullable();

            $table->foreignId('category_id')->constrained();

            // Capacity management for the school project
            $table->integer('max_participants')->nullable();

            // Flow Control
            $table->boolean('requires_approval')->default(false);

            // Target Audience
            $table->foreignId('major_id')->nullable()->constrained()->onDelete('cascade');
            $table->integer('target_year')->nullable();

            // Time Management
            $table->dateTime('start_time')->nullable();
            $table->dateTime('end_time')->nullable();
            $table->dateTime('registration_deadline')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('activities');
    }
};
