def calculate_underwrite(data: dict) -> dict:
    loan = data['purchase_price'] - data['down_payment']
    monthly_rate = data['rate'] / 100 / 12
    n = data['term_years'] * 12
    monthly_debt = 0.0
    if loan > 0 and monthly_rate > 0:
        monthly_debt = loan * (monthly_rate * (1 + monthly_rate) ** n) / ((1 + monthly_rate) ** n - 1)

    rent = data['rent']
    taxes_m = data['taxes'] / 12
    insurance_m = data['insurance'] / 12
    hoa_m = data['hoa']
    vacancy_m = rent * data['vacancy']
    maintenance_m = rent * data['maintenance']
    mgmt_m = rent * data['mgmt_fee']

    monthly_expenses = taxes_m + insurance_m + hoa_m + vacancy_m + maintenance_m + mgmt_m
    noi_monthly = rent - monthly_expenses
    monthly_cashflow = noi_monthly - monthly_debt

    annual_noi = noi_monthly * 12
    cap_rate = annual_noi / data['purchase_price'] if data['purchase_price'] else 0
    cash_invested = data['down_payment']
    cash_on_cash = (monthly_cashflow * 12) / cash_invested if cash_invested else 0
    dscr = noi_monthly / monthly_debt if monthly_debt else 0

    return {
        'monthly_debt': round(monthly_debt, 2),
        'monthly_expenses': round(monthly_expenses, 2),
        'noi_monthly': round(noi_monthly, 2),
        'monthly_cashflow': round(monthly_cashflow, 2),
        'cap_rate': round(cap_rate, 4),
        'cash_on_cash_return': round(cash_on_cash, 4),
        'dscr': round(dscr, 3),
    }
