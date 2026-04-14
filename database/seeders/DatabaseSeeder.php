<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $user = User::factory()->create([
            'name' => 'Demo Team',
            'email' => 'demo@example.com',
            'password' => bcrypt('password'),
        ]);

        $user->tasks()->createMany([
            [
                'title' => 'Design the landing page',
                'description' => 'Create a modern and responsive landing page design using Figma.',
                'status' => 'completed',
            ],
            [
                'title' => 'Setup Laravel API',
                'description' => 'Initialize the backend with Sanctum and Inertia.',
                'status' => 'in_progress',
            ],
            [
                'title' => 'Implement Task CRUD',
                'description' => 'Build the frontend components for managing tasks.',
                'status' => 'pending',
            ],
        ]);
    }
}
