angular.module('sampleApp')
  .controller('StudentController', function($scope, $http) {

    const apiUrl = 'http://localhost:4000/api/students';
    $scope.message = 'Розділ студентів';
    $scope.students = [];
    $scope.form = {};
    $scope.editId = null;

    const refresh = () => {
      $http.get(apiUrl).then(res => $scope.students = res.data);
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

    $scope.edit = function(s) {
      $scope.editId = s._id;
      $scope.form = {
        name: s.name,
        surname: s.surname,
        birthDate: s.birthDate ? s.birthDate.substring(0, 10) : '',
        groupNumber: s.groupNumber
      };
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
      if (confirm('Видалити студента?')) {
        $http.delete(`${apiUrl}/${id}`).then(() => refresh());
      }
    };
  });
