import random
def get_choices():
    player_choice = input("enter choice(rock,paper,scissor): \n")
    options = ["rock","paper","scissor"]
    computer_choice = random.choice(options)
    choices = {"Player":player_choice,"Computer":computer_choice}

    return choices

def check_win(Player,Computer):
    print(f"Computer choice {Computer}")
    if Player==Computer:
       return("It's a draw")
    elif Player == "rock":
      if Computer == "paper":
       return "paper covers rock,you lose"
      else:
       return "rock destroys scissors,you win"
    elif Player == "paper": 
      if Computer == "rock":
        return "paper covers rock,you win"
      else:
        return "scissor cut paper,you lose"
    elif Player == "scissor": 
      if Computer == "paper":
        return "scissor cuts paper,you win"
      else:
        return "rock destroys scissor,you lose"
 
choices=get_choices()
result = check_win(choices["Player"],choices["Computer"])
print(result)
