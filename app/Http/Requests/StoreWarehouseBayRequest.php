<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreWarehouseBayRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'max_weight_kg' => $this->sanitizeNumber(
                $this->input('max_weight_kg')
            ),

            'max_volume_cbm' => $this->sanitizeNumber(
                $this->input('max_volume_cbm')
            ),
        ]);
    }

    private function sanitizeNumber(mixed $value): mixed
    {
        if (! is_string($value)) {
            return $value;
        }

        $value = trim($value);

        // Remove commas only when they are valid thousands separators.
        if (preg_match('/^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/D', $value)) {
            $value = str_replace(',', '', $value);
        }

        return $value;
    }

    public function rules(): array
    {
        return [
            'max_weight_kg' => [
                'required',
                'numeric',
                'gt:0',
                'max:9999999999.99',
            ],

            'max_volume_cbm' => [
                'required',
                'numeric',
                'gt:0',
                'max:9999999999.99',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'max_weight_kg.required' =>
                'Please enter the maximum weight capacity.',
            'max_weight_kg.numeric' =>
                'The maximum weight must be a number.',
            'max_weight_kg.gt' =>
                'The maximum weight must be greater than zero.',
            'max_weight_kg.max' =>
                'The maximum weight exceeds the allowed limit.',

            'max_volume_cbm.required' =>
                'Please enter the maximum volume capacity.',
            'max_volume_cbm.numeric' =>
                'The maximum volume must be a number.',
            'max_volume_cbm.gt' =>
                'The maximum volume must be greater than zero.',
            'max_volume_cbm.max' =>
                'The maximum volume exceeds the allowed limit.',
        ];
    }
}
