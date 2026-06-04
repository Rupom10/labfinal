def sum_of_evens_from_name(full_name):
    # ১. সব স্পেস রিমুভ করা
    cleaned_name = full_name.replace(" ", "")
    
    # খালি স্ট্রিং হলে সরাসরি ০ রিটার্ন করা
    if not cleaned_name:
        return 0
        
    # ২. সবগুলো ক্যারেক্টারের ASCII ভ্যালুর যোগফল বের করা
    ascii_sum = sum(ord(char) for char in cleaned_name)
    
    # ৩. ১ থেকে সেই যোগফল পর্যন্ত সব জোড় (Even) সংখ্যার যোগফল বের করা
    total_even_sum = sum(i for i in range(2, ascii_sum + 1, 2))
    
    return total_even_sum