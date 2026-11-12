<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('type')->default('Work'); // Work | Personal | Academic
            $table->string('summary');
            $table->text('problem')->nullable();
            $table->text('role')->nullable();
            $table->text('challenge')->nullable();
            $table->text('result')->nullable();
            $table->json('stack')->nullable();
            $table->string('color')->default('#7c5cff');
            $table->string('image')->nullable();
            $table->string('link')->nullable();
            $table->boolean('featured')->default(false);
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
