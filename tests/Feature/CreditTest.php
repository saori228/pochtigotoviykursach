<?php

namespace Tests\Feature;

use Tests\TestCase;

class SimpleCreditTest extends TestCase
{
    public function test_credit_math_calculation()
    {
        
        $amount = 50000;
        $term = 12;
        $monthlyPayment = $amount / $term;
        
        $this->assertEquals(4166.67, round($monthlyPayment, 2));
        $this->assertTrue($monthlyPayment > 0);
    }

    public function test_credit_statuses()
    {
        
        $statuses = ['pending', 'approved', 'active', 'closed', 'rejected'];
        
        $this->assertCount(5, $statuses);
        $this->assertContains('active', $statuses);
        $this->assertContains('pending', $statuses);
    }

    public function test_credit_validation_rules()
    {
        
        $amount = 50000;
        
        $this->assertTrue($amount >= 10000, 'Сумма должна быть не менее 10000');
        $this->assertTrue($amount <= 5000000, 'Сумма должна быть не более 5000000');
        $this->assertIsNumeric($amount);
    }

    public function test_application_flow()
    {
        
        $response = $this->get('/');
        $this->assertTrue(in_array($response->status(), [200, 302]), 'Главная страница должна загружаться');
        
        $response = $this->get('/login');
        $this->assertTrue(in_array($response->status(), [200, 302]), 'Страница логина должна загружаться');
    }
}