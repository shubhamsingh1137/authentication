<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
    // Logged-in user
    public function me(Request $request)
    {
        return response()->json([
            "status" => true,
            "user" => $request->user()
        ]);
    }

    // All users
    public function index()
    {
        $users = User::all();

        return response()->json([
            'status' => true,
            'data' => $users
        ]);
    }
}
