angular.module('sampleApp')
  .controller('GroupController', function($scope, $http) {
    const apiUrl = 'http://localhost:4000/api/groups';
    $scope.message = 'Розділ груп';
    $scope.groups = [];
    $scope.form = {};
    $scope.editId = null;

    const refresh = () => {
      $http.get(apiUrl).then(res => $scope.groups = res.data);
    };
    refresh();

    $scope.save = function(formRef) {
      if (formRef.$invalid) return;

      if ($scope.editId) {
        $http.put(`${apiUrl}/${$scope.editId}`, $scope.form).then(() => {
          $scope.cancel(formRef);
          refresh();
        });
      } else {
        $http.post(apiUrl, $scope.form).then(() => {
          $scope.cancel(formRef);
          refresh();
        });
      }
    };

    $scope.edit = function(g) {
      $scope.editId = g._id;
      $scope.form = { name: g.name };
    };

    $scope.cancel = function(formRef) {
      $scope.editId = null;
      $scope.form = {};
      if (formRef) {
        formRef.$setPristine();
        formRef.$setUntouched();
      }
    };

    $scope.remove = function(id) {
      if (confirm('Видалити групу?')) {
        $http.delete(`${apiUrl}/${id}`).then(() => refresh());
      }
    };
  });
