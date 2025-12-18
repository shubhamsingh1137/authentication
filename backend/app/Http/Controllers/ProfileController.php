<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Profile;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    /* ===========================
       CREATE PROFILE (USER)
       =========================== */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|unique:profiles,email',
            'phone' => 'nullable|string',
            'designation' => 'nullable|string',
            'gender' => 'nullable|in:male,female,other',
            'profile_picture' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        if ($request->hasFile('profile_picture')) {
            $validate['profile_picture'] =
                $request->file('profile_picture')->store('profile_picture', 'public');
        }

        $profile = Profile::create([
            'user_id' => $request->user()->id,
            ...$validate
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Profile created successfully',
            'data' => $profile
        ], 201);
    }

    /* ===========================
       UPDATE PROFILE (ADMIN)
       =========================== */
    public function update(Request $request, $id)
    {
        $profile = Profile::find($id);

        if (!$profile) {
            return response()->json([
                'status' => false,
                'message' => 'Profile not found'
            ], 404);
        }

        $validate = $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|unique:profiles,email,' . $profile->id,
            'phone' => 'nullable|string',
            'designation' => 'nullable|string',
            'gender' => 'nullable|in:male,female,other',
            'profile_picture' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        if ($request->hasFile('profile_picture')) {

            if ($profile->profile_picture) {
                Storage::delete($profile->profile_picture);
            }

            $validate['profile_picture'] =
                $request->file('profile_picture')->store('profile_picture', 'public');
        }

        $profile->update($validate);

        return response()->json([
            'status' => true,
            'message' => 'Profile updated successfully',
            'data' => $profile
        ]);
    }

    /* ===========================
       GET LOGGED-IN USER PROFILE
       =========================== */
    public function show(Request $request)
    {
        $profile = Profile::where('user_id', $request->user()->id)->first();

        if (!$profile) {
            return response()->json([
                'status' => false,
                'message' => 'Profile not found'
            ], 404);
        }

        return response()->json([
            'status' => true,
            'data' => $profile
        ]);
    }

    /* ===========================
       GET ALL PROFILES (ADMIN)
       =========================== */
    public function allProfiles()
    {
        $profiles = Profile::with('user')->get();

        return response()->json([
            'status' => true,
            'data' => $profiles
        ]);
    }

    // delete profile admin
    public function destroy($id)
    {
        $profile = Profile::find($id);

        if (!$profile) {
            return response()->json([
                'status' => false,
                'message' => 'profile not found'
            ], 404);
        }
        if ($profile->profile_picture) {
            storage::delete($profile->profile_picture);
        }
        //delete profile from db
        $profile->delete();

        return response()->json([
            'status' => true,
            'message' => 'profile deleted succesfully'
        ]);
    }
}
