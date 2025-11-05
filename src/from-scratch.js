const makeIdFunc = () => {
  let id = 0;
  const identity = () => {
    id++;
    return id;
  }
  return identity;
};

const makePasswordChecker = (correctPassword) => {
  let attempt = 0;
  const guessed = (guess) => {
    attempt++;
    if (attempt > 3) {
      return "Account locked";
    }
    if (guess === correctPassword) {
      return true;
    } 
    return false;
  }
  return guessed;
};

const makeMultiplier = (multiplier) => {
  const multiply = (nums) => {
    return nums.map((num) => num*multiplier);
  }
  return multiply;
};

const makeFilterByLength = (length) => {
  const filtered = (strings) => {
    return strings.filter((string) => string.length <= length);
  }
  return filtered;
};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(grade) {
      if (grade <= 100 && grade >= 0) {
        grades.push(grade);
        return true;
      }
      return false;
    },
    getAverage() {
      const avg = grades.reduce((acc,num) => acc + num, 0) / grades.length;
      return Number.isNaN(avg) ? 0 : avg;
    }
  }
};

const makeShoppingList = () => {
  const items = [];
  return {
    getItems() {
      return [...items];
    },
    addItem(item) {
      items.push(item);
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`)
      return items.length;
    },
    removeItem(item) {
      const index = items.indexOf(item);
      if (index === -1) {
        console.log(`${item} not found.`);
        return false;
      } else {
        items.splice(index,1);
        console.log(`${item} successfully removed. You now have ${items.length} item(s).`)
        return true;
      }
    }
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
