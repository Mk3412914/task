function findDupilcate(nums) {
    let slow = nums[0];
    let fast = nums[0];

    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    }
    while (slow !== fast);

    fast = nums[0];
    while(slow !== fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;

}
console.log(findDupilcate([1, 2, 3, 2, 4, 1]));
   