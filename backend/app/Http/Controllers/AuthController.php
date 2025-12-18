<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    // ================= REGISTER =================
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            "name" => "required|string|max:255",
            "email" => "required|email|unique:users",
            "password" => "required|min:6|confirmed"
        ]);

        if ($validator->fails()) {
            return response()->json([
                "status" => false,
                "errors" => $validator->errors()->all()
            ], 422);
        }

        $user = User::create([
            "name" => $request->name,
            "email" => $request->email,
            "password" => Hash::make($request->password)
        ]);

        return response()->json([
            "status" => true,
            "message" => "User registered successfully",
            "token" => $user->createToken("App")->plainTextToken,
            "user" => [
                "name" => $user->name,
                "email" => $user->email
            ]
        ], 201);
    }

    // ================= LOGIN =================
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            "email" => "required|email",
            "password" => "required"
        ]);

        if ($validator->fails()) {
            return response()->json([
                "status" => false,
                "errors" => $validator->errors()->all()
            ], 422);
        }

        if (!Auth::attempt($request->only("email", "password"))) {
            return response()->json([
                "status" => false,
                "errors" => ["Invalid credentials"]
            ], 401);
        }

        $user = Auth::user();

        return response()->json([
            "status" => true,
            "message" => "Login successful",
            "token" => $user->createToken("App")->plainTextToken,
            "user" => [
                "name" => $user->name,
                "email" => $user->email
            ]
        ], 200);
    }

    // ================= LOGOUT =================
    public function logout(Request $request)
    {
        // current access token delete
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            "status" => true,
            "message" => "Logged out successfully"
        ], 200);
    }

}
