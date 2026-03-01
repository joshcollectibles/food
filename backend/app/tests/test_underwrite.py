from app.services.underwrite import calculate_underwrite


def test_underwrite_positive_cashflow():
    result = calculate_underwrite(
        {
            'purchase_price': 300000,
            'down_payment': 60000,
            'rate': 6.5,
            'term_years': 30,
            'rent': 2800,
            'taxes': 3600,
            'insurance': 1500,
            'hoa': 120,
            'vacancy': 0.05,
            'maintenance': 0.08,
            'mgmt_fee': 0.08,
        }
    )
    assert result['monthly_debt'] > 0
    assert result['cap_rate'] > 0
    assert result['dscr'] > 1


def test_underwrite_zero_down_payment_allowed():
    result = calculate_underwrite(
        {
            'purchase_price': 200000,
            'down_payment': 0,
            'rate': 7,
            'term_years': 30,
            'rent': 1800,
            'taxes': 2400,
            'insurance': 1200,
            'hoa': 0,
            'vacancy': 0.05,
            'maintenance': 0.05,
            'mgmt_fee': 0.07,
        }
    )
    assert result['cash_on_cash_return'] == 0
