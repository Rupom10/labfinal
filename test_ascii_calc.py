import pytest
from ascii_calc import sum_of_evens_from_name

def test_standard_input():
    # "AB" এর ASCII সাম: ৬৫ + ৬৬ = ১৩১। ২ থেকে ১৩০ পর্যন্ত জোড় সংখ্যার যোগফল = ৪২৯০
    assert sum_of_evens_from_name("AB") == 4290

def test_empty_and_whitespace():
    # খালি বা শুধু স্পেস থাকলে আউটপুট ০ আসবে
    assert sum_of_evens_from_name("") == 0
    assert sum_of_evens_from_name("     ") == 0

def test_special_characters():
    # "!" এর ASCII ভ্যালু ৩৩। ২ থেকে ৩২ পর্যন্ত জোড় সংখ্যার যোগফল = ২৭২
    assert sum_of_evens_from_name("!") == 272