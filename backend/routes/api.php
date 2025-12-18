<?php


use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post("register", [AuthController::class, 'register']);
Route::post("login", [AuthController::class, 'login']);
Route::middleware("auth:sanctum")->post("logout", [AuthController::class, "logout"]);


Route::middleware('auth:sanctum')->get('/me', [UserController::class, 'me']);
Route::middleware('auth:sanctum')->get('/users', [UserController::class, 'index']);


Route::middleware('auth:sanctum')->post('profile', [ProfileController::class, 'store']);

Route::middleware('auth:sanctum')->put('profile/{id}', [ProfileController::class, 'update']);

Route::middleware('auth:sanctum')->get('profile', [ProfileController::class, 'show']);

Route::middleware('auth:sanctum')->get('profiles', [ProfileController::class, 'allProfiles']);


Route::middleware('auth:sanctum')->delete('profile/{id}', [ProfileController::class, 'destroy']);



