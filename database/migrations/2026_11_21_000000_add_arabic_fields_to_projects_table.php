<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->string('summary_ar')->nullable()->after('summary');
            $table->text('problem_ar')->nullable()->after('problem');
            $table->text('role_ar')->nullable()->after('role');
            $table->text('challenge_ar')->nullable()->after('challenge');
            $table->text('result_ar')->nullable()->after('result');
        });
    }

    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn(['summary_ar', 'problem_ar', 'role_ar', 'challenge_ar', 'result_ar']);
        });
    }
};
