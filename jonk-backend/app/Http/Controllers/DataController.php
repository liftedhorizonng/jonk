<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DataController extends Controller
{
    public function index()
    {
        $people = [
                [
                    'name'=> 'Abiodun',
                
                    "age"=>30
                ],

                [
                "name"=> "Demi",
                "age"=>45
                ],
                [
                "name"=> "Dara",
                "age"=>3
                ],
                [
                "name"=> "Daniel",
                "age"=>50
                ],
                [
                "name"=> "Tolu",
                "age"=>22
                ],

            ];

        return response()->json([
            'data' => $people,
            'message' => 'Succeed'
        ]);
    }
}
