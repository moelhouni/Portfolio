<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Project extends Model
{
    protected $fillable = [
        'title', 'slug', 'type', 'summary', 'problem', 'role', 'challenge',
        'summary_ar', 'problem_ar', 'role_ar', 'challenge_ar', 'result_ar',
        'result', 'stack', 'color', 'image', 'link', 'featured', 'sort',
    ];

    protected function casts(): array
    {
        return ['stack' => 'array', 'featured' => 'boolean'];
    }

    protected static function booted(): void
    {
        static::saving(function (Project $p) {
            if (! $p->slug) {
                $p->slug = Str::slug($p->title);
            }
        });
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
