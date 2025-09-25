(function(){
    'use strict'
    //x="samo";
    angular.module('soln1',[])
    .controller('cont1', LunchCheckController);
    LunchCheckController.$inject=['$scope'];
    
       

    function LunchCheckController($scope){
        $scope.meal_list="";
        $scope.textMsg="";

        function getDisplayText(){
            if(meal_count($scope.meal_list)>3)
                return "Too Much";
            else
               return "Enjoy";
        }

       $scope.setDisplayText=function (){
            if($scope.meal_list!==null && $scope.meal_list!=='')
                $scope.textMsg=getDisplayText();
            else
                 $scope.textMsg="Please enter data first";
        }

        function meal_count(string_meal_list){
            const arr = string_meal_list.split(",");
            const filteredArray = arr.filter(item => item !== null && item !== undefined && item !== '');
            return filteredArray.length;
        }
       

        }
})();