function twosum(nums, target){
    let left = 0;
    let right = nums.lenght-1;

    while(left < right){
        let sum = nums[left] + nums[right];

        if(sum === target){
            return [left, right];
        }
        else if(sum < target){
            left++;
        }
        else {
            right--;
        }
    }
    return [];
}
console.log(twosum([2,7,11,15]));