# FizzBuzz

<!-- Integer's -->

FUNCTION fizzBuzz(n):

    IF n is NOT an integer OR n < 1 OR n >= 100:
        PRINT "Error"
        STOP

    FOR i FROM 1 TO n (inclusive):

        IF i divisible by 3 AND i divisible by 5:
            PRINT "FizzBuzz"

        ELSE IF i divisible by 3:
            PRINT "Fizz"

        ELSE IF i divisible by 5:
            PRINT "Buzz"

        ELSE:
            PRINT i

END FUNCTION

<!--Words Alphabet -->

FUNCTION letterOccurrence(word):

    IF word is NOT a string:
        PRINT "Error"
        STOP execution

    CREATE an empty object called counts

    CONVERT word to lowercase

    FOR each character in word:
        IF character is NOT a letter:
            PRINT "Error"
            STOP execution

        IF counts does NOT have this character:
            SET counts[character] = 1
        ELSE:
            INCREMENT counts[character] by 1

    FOR each key in counts:
        PRINT key + counts[key]
