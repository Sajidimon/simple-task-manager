<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Task;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_create_task(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post('/tasks', [
            'title' => 'Test Task',
            'description' => 'Test Description',
            'status' => 'pending',
        ]);

        $response->assertStatus(302);
        $this->assertDatabaseHas('tasks', [
            'title' => 'Test Task',
            'user_id' => $user->id,
        ]);
    }

    public function test_user_cannot_update_others_task(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $task = $user1->tasks()->create([
            'title' => 'User 1 Task',
            'status' => 'pending',
        ]);

        $response = $this->actingAs($user2)->patch("/tasks/{$task->id}", [
            'title' => 'Hacked',
        ]);

        $response->assertStatus(403);
    }
}
